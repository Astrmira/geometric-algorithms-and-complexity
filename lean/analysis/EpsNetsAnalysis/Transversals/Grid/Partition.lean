module

public import EpsNetsAnalysis.Transversals.Grid.Routing

@[expose] public section

namespace EpsNets3D.Transversals.Grid
noncomputable section
open scoped Classical
open Finset


open BinaryGrid
variable {d q : ℕ} {r : Label}

theorem col (S : Finset Label) (u i : ℕ) : (route S u i).1 = (route S u 0).1 / 2^i := by
  induction i with
  | zero => simp
  | succ i ih => simp only [route,ih,pow_succ,←Nat.div_div_eq_div_mul]

theorem row (S : Finset Label) (u i j : ℕ) :
    (route S u (i+j)).2/2^j = (route S u i).2 := by
  induction j with
  | zero => simp
  | succ j ih =>
    rw [← Nat.add_assoc,pow_succ',← Nat.div_div_eq_div_mul,intermediate,ih]

theorem hit_route (S : Finset Label) (u : ℕ) (a : r.1 ≤ d) :
    hit d (cell S d u) r ↔ route S u r.1 = (2*r.2.1,2*r.2.2) := by
  have e := row S u r.1 (d-r.1)
  rw [Nat.add_sub_of_le a] at e
  rw [Prod.ext_iff]
  simp only [hit,cell,e]
  rw [col S u r.1]

theorem cell_valid (S : Finset Label) (u : ℕ) (e : u < q) (h : 2*q ≤ 2^d) :
    cell S d u ∈ cells d := by
  rw [mem_cells]
  have a := start S d u
  have b := row S u 0 d
  rw [Nat.zero_add] at b
  exact ⟨by omega, Nat.div_eq_zero_iff_lt (by positivity) |>.mp b⟩

theorem select_iff (S : Finset Label) (r : Label) :
    marked S r.1 (2*r.2.1) (2*r.2.2) ↔ r ∉ S := by
  obtain ⟨i,a,b⟩ := r
  simp [marked,turn]

theorem routes (S : Finset Label) (m : r ∈ labels d) (f : fits q r) :
    (∃ u < q, hit d (cell S d u) r) ↔ r ∉ S := by
  have c := (mem_labels.mp m).1
  constructor
  · rintro ⟨u,_,a⟩
    have g := route_mark S u r.1
    rw [(hit_route S u c).mp a] at g
    exact (select_iff S r).mp g
  intro v
  have b := (mem_cells.mp (corner_mem m)).2
  have a : 2*r.2.2 < 2^r.1 := by
    have e := (Nat.div_lt_iff_lt_mul (by positivity : 0 < 2^(d-r.1))).mpr
      (show (corner d r).2 < 2^r.1 * 2^(d-r.1) by
        rwa [←pow_add,Nat.add_sub_of_le c])
    rwa [(corner_hit d r).2] at e
  obtain ⟨u,g⟩ := route_onto S _ _ _ a ((select_iff S r).mpr v)
  have e := (hit_route S u c).mpr g
  refine ⟨u,?_,e⟩
  have l : (cell S d u).1 /2^r.1 < 2*r.2.1+1 := by rw [e.1];omega
  have k := ((Nat.div_lt_iff_lt_mul (by positivity)).mp l).trans_le f
  have t := start S d u
  omega

/-- 截断二进表的精确分割，允许任意删去标号。 -/
theorem partition (D : 2*q ≤ 2^d) (S : Finset Label) :
    ∃ Q ⊆ cells d, Q.card = q ∧
      ∀ r ∈ labels d, fits q r →
        (Q.filter (fun x => hit d x r)).card = if r ∈ S then 0 else 1 := by
  have inj : Function.Injective (cell S d) := fun u v h =>
    (start S d u).symm.trans ((congrArg (fun z : Cell => z.1/2) h).trans (start S d v))
  refine ⟨(range q).image (cell S d),image_subset_iff.mpr fun u a =>
    cell_valid S u (mem_range.mp a) D,by rw [card_image_of_injective _ inj,card_range],?_⟩
  intro r m f
  by_cases p : r ∈ S
  · rw [ite_eq_left p,card_eq_zero]
    apply eq_empty_iff_forall_notMem.mpr
    intro x g
    obtain ⟨w,h⟩ := mem_filter.mp g
    obtain ⟨u,e,rfl⟩ := mem_image.mp w
    exact ((routes S m f).mp ⟨u,mem_range.mp e,h⟩) p
  rw [ite_eq_right p,card_eq_one]
  obtain ⟨u,e,h⟩ := (routes S m f).mpr p
  refine ⟨cell S d u,?_⟩
  ext x
  rw [mem_singleton]
  constructor
  · intro w
    obtain ⟨a,b⟩ := mem_filter.mp w
    obtain ⟨v,_,rfl⟩ := mem_image.mp a
    have t := (mem_labels.mp m).1
    exact congrArg (cell S d)
      (route_injective S r.1 (((hit_route S v t).mp b).trans ((hit_route S u t).mp h).symm))
  rintro rfl
  exact mem_filter.mpr ⟨mem_image_of_mem _ (mem_range.mpr e),h⟩

end
end EpsNets3D.Transversals.Grid
