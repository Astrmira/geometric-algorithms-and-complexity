module

public import EpsNetsAnalysis.Transversals.Remaining.Ray

@[expose] public section
namespace EpsNets3D.Transversals.GreedyCap
open Nav Cube
noncomputable section
open scoped Classical

theorem raw_coordinates {h w p : V} {T : V ≃ₗᵢ[ℝ] V} {a b : ℝ}
    (tw : T w = vec ‖w‖ 0 0) (th : T h = vec a b 0) (hb : 0 ≤ b)
    (e : a^2+b^2 = ‖h‖^2) (h0 : h ≠ 0) (w0 : w ≠ 0)
    (hcov : edge h w) (hl : ‖h‖ ≤ ‖w‖) (hp : ‖h‖ ≤ ‖p‖)
    (wp : edge w p) (no : ¬ edge h p) :
    Raw (decide (edge w h)) (T p) (if edge w h then ‖h‖ else ‖w‖) := by
  have hh := norm_pos_iff.mpr h0
  have hw := norm_pos_iff.mpr w0
  have ax (q : V) : inner ℝ w q = ‖w‖*(T q) 0 := by
    rw [← T.inner_map_map,tw,dot0]; ring
  have A : 2*a*‖w‖ > ‖h‖^2 := by
    rw [edge,real_inner_comm,ax,th] at hcov
    change 2*(‖w‖*a) > ‖h‖^2 at hcov
    linarith
  have X : ‖w‖ < 2*(T p) 0 := by
    rw [edge,ax] at wp
    apply lt_of_mul_lt_mul_left _ hw.le
    linarith
  have Y : 2*(a*(T p) 0 + b*(T p) 1) ≤ ‖h‖^2 := by
    rw [edge,← T.inner_map_map h p,th,dot0] at no
    linarith
  by_cases both : edge w h
  · rw [ite_eq_left both,decide_eq_true both]
    rw [edge,ax,th] at both
    change 2*(‖w‖*a) > ‖w‖^2 at both
    have ag : ‖w‖ < 2*a := by
      apply lt_of_mul_lt_mul_left _ hw.le
      linarith only [both]
    exact ⟨hh,hl.trans_lt X,fun _ => by rwa [T.norm_map],
      fun _ => steep hh hb e (hl.trans ag.le) (hl.trans_lt X) Y⟩
  · rw [ite_eq_right both,decide_eq_false both]
    refine ⟨hw,X,fun h => by contradiction,fun h => shallow hh hl hb e A X Y ?_⟩
    exact h.resolve_left Bool.false_ne_true

theorem reduce (both : Limit true) (one : Limit false) : LocalCap := by
  intro h w P hn wn hw le later sep
  obtain ⟨T,a,b,tw,th,hb,e⟩ := frame h w
  let m := decide (edge w h)
  let s := if edge w h then ‖h‖ else ‖w‖
  have pos : 0 < s := by
    unfold s
    split
    · exact norm_pos_iff.mpr hn
    · exact norm_pos_iff.mpr wn
  have data (p : V) (hp : p ∈ P) : Raw m (T p) s :=
    raw_coordinates tw th hb e hn wn hw le (later p hp).1 (later p hp).2.1 (later p hp).2.2
  have lim : Limit m := by cases m <;> assumption
  have answer := lim P (fun p => factor (T p) • T p) (fun p => 1000*factor (T p)*s)
    (fun p hp => (scale (data p hp)).2) (by
      intro p hp q hq ne
      apply together pos (scale (data p hp)).1 (scale (data q hq)).1
      rw [Apart,T.inner_map_map,T.norm_map,T.norm_map]
      exact sep _ hp _ hq ne)
  simpa only [m,decide_eq_true_eq] using answer

end
end EpsNets3D.Transversals.GreedyCap
