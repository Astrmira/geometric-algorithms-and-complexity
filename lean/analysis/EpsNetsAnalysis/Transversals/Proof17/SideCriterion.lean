module

public import EpsNetsAnalysis.Transversals.Proof17.ValidCenters

@[expose] public section
namespace EpsNets3D.Transversals.Records.Assign
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Cluster
variable {e a : Arc} {i j : Label} {b : Bool} {s : ℕ} {L : List Arc}
variable {f g : Choice}
variable {u v : Payload} {k : ℕ}
variable {d : Bool} {x y z : Center}

def locate (p : Sample) : Center := ((p.x:ℝ)/p.q,(p.y:ℝ)/p.q)

theorem witness {p : Sample} (v : Valid p) : Possible p.u p.d := by
  obtain ⟨q,t,m,a⟩ := v
  have h : (0:ℝ) < p.q := by exact_mod_cast q
  refine ⟨p.e,p.b,locate p,t,region_iff.mpr ?_,?_⟩
  · intro j z
    let r := test (tip p.e p.b) p.u j
    have k : (r.a:ℝ)*p.x+r.b*p.y+r.c*p.q < 0 := by exact_mod_cast (a j z)
    have u : value r (locate p) * p.q < 0 := by
      unfold value locate
      simpa only [Prod.fst,Prod.snd,add_mul,mul_assoc,div_mul_cancel₀ _ h.ne'] using k
    exact neg_of_mul_neg_left u h.le
  unfold OnSide locate
  split_ifs at m ⊢
  · exact div_pos (by exact_mod_cast m) h
  exact div_neg_of_neg_of_pos (by exact_mod_cast m) h

theorem side_unique (h : OnSide x b) (k : OnSide x d) : b = d := by
  cases b <;> cases d <;> simp_all [OnSide] <;> linarith

theorem possible_iff : Possible u d ↔ fixed u ≠ some (!d) := by
  constructor
  · rintro ⟨e,b,x,rfl,t,h⟩ r
    have a := side_unique h (forced t r)
    cases d <;> simp at a
  intro k
  obtain ⟨p,h,t⟩ := List.any_eq_true.mp (complete u d k)
  obtain ⟨rfl,rfl⟩ := of_decide_eq_true t
  exact witness (of_decide_eq_true (List.all_eq_true.mp checked p h))

theorem side_of_fixed (t : Possible u b) (g : fixed u = some d) : b = d := by
  have a := possible_iff.mp t
  cases b <;> cases d <;> simp_all

end
end EpsNets3D.Transversals.Records.Assign
