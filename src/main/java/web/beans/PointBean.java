package web.beans;

import com.google.gson.Gson;
import jakarta.faces.bean.ManagedBean;
import jakarta.annotation.PostConstruct;
import jakarta.faces.bean.ApplicationScoped;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.Query;
import jakarta.persistence.TypedQuery;
import jakarta.transaction.Transactional;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import lombok.Getter;
import lombok.Setter;
import web.models.Point;
import lombok.Data;


@ManagedBean
@ApplicationScoped
@Getter
@Setter
@Data
public class PointBean implements Serializable {

    private double x = 0.0;
    private double y = 0.0;
    private double r = 0.0;

    @PersistenceContext(unitName = "pointPU")
    private EntityManager em;

    @Getter
    public List<Point> results = new ArrayList<>();


    @PostConstruct
    public void initialize() {
        loadFromDB();
    }

    private void loadFromDB() {
        TypedQuery<Point> query = em.createQuery("SELECT p FROM Point p", Point.class);
        if(!query.getResultList().isEmpty()) results = query.getResultList();
        else results = new ArrayList<>();
    }

    @Transactional
    public void checkhit() {
        if (r <= 0) {
            return;
        }
        boolean hit = isinarea(x, y, r);
        Point point = new Point();
        point.setX(x);
        point.setY(y);
        point.setR(r);
        point.setHit(hit);
        point.setTime(LocalDateTime.now());

        em.persist(point);
        em.flush();
        this.addResult(point);
    }

    private boolean isinarea(double x, double y, double r) {
        if ((x <= 0 && y >= 0)
                && (x >= -r && x + y <= r)){
            return true;
        }

        if((x >= 0 && y <= 0)
                && (x*x + y*y <= r*r)){
            return true;
        }

        if((x <= 0 && y <= 0)
                && (x >= -r)
                && (y >= -r/2)){
            return true;
        }

        return false;
    }
    @Transactional
    public void addResult(Point point) {
        if (point != null) {
            em.persist(point);
        }
        results.add(point);
    }
    @Transactional
    public void clearallpoints() {
        Query deleteQuery = em.createQuery("DELETE FROM Point p");
        int deletedCount = deleteQuery.executeUpdate();
        System.out.println("Deleted " + deletedCount + " points from the database");

        results.clear();
    }

    public String getPointsJson() {
        return new Gson().toJson(results);
    }
}



