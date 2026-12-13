module

public import EpsNetsAnalysis.TwoB.Windows

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {J : Type} {r M : ℕ} {L : J → ℝ} {l κ ε G : ℝ}
variable {I : Inner r M L l κ ε G} {S : Scales I}

namespace Merge

variable (W : Merge S)


/-- 外表旧行原样保留。 -/
theorem out_high (x : W.O.Row) (v : W.O.Item) (e : W.O.hit x v) :
    -2 ≤ (W.ext v).score κ (W.U.x x) := by
  unfold ext
  rw [Curve.out_score]
  linarith only [S.kcap, mul_le_mul_of_nonneg_left (W.U.member x v e) (mul_pos S.dpos S.dp).le]

theorem out_wins (x : W.O.Row) (v w : W.O.Item) (e : W.O.hit x v) (h : ¬W.O.hit x w) :
    (W.ext w).score κ (W.U.x x) < (W.ext v).score κ (W.U.x x) := by
  unfold ext
  rw [Curve.out_score,Curve.out_score]
  apply sub_lt_sub_right
  exact mul_lt_mul_of_pos_left (W.U.strict x v w e h) (mul_pos S.dpos S.dp)

/-- 内表旧行的余量先于外表的尺度选择。 -/
theorem inner_high (g : W.O.Port) (x : I.A.Row) (v : I.A.Item) (e : I.A.hit x v) :
    -(1/10) < (W.localV g v).score κ (W.pos g (I.T.x x)) := by
  rw [W.ins_score _ _ _ (I.T.hx x).1]
  have hm := mul_le_mul_of_nonneg_left (I.T.member x v e) I.ap.le
  have hx := mul_le_mul_of_nonneg_left (I.T.hx x).2 S.dpos.le
  have ht := (abs_le.mp (W.ext_bound g (I.A.home v)).2.1).1
  linarith only [hm,hx,ht,I.au,S.dcap,S.xu,I.ok.e1]

theorem inner_wins (g : W.O.Port) (x : I.A.Row) (v w : I.A.Item)
    (e : I.A.hit x v) (h : ¬ I.A.hit x w) :
    (W.localV g w).score κ (W.pos g (I.T.x x)) <
      (W.localV g v).score κ (W.pos g (I.T.x x)) := by
  rw [W.ins_score _ _ _ (I.T.hx x).1, W.ins_score _ _ _ (I.T.hx x).1]
  linarith only [S.margin x v w e h,S.xp,(abs_le.mp (W.ext_bound g (I.A.home v)).2.1).1,
    (abs_le.mp (W.ext_bound g (I.A.home w)).2.1).2]

/-- 新冻结行上的成员优于同一旧端口中的全部其他段。 -/
theorem split_same (g : W.O.Port) (b : S.P.B) (v w : W.O.Item)
    (hv : g = W.O.home v) (hw : g = W.O.home w)
    (e : b = S.P.block (W.O.rank v)) (hn : b ≠ S.P.block (W.O.rank w)) :
    (W.ext w).score κ (W.split g b) < (W.ext v).score κ (W.split g b) := by
  have err (a : W.O.Item) (ha : g = W.O.home a) :
      |((W.U.v a).score (κ*(S.δ*S.D)) (W.split g b) - W.U.level g)/(κ*(S.δ*S.D))
       - (S.P.τ b * S.F (W.O.rank a) - (S.F (W.O.rank a))^2)| < S.ω/3 := by
    rw [ha,← W.U.common a]
    exact cut_error (W.U.close a) S.o (W.U.ht _).1 (S.law.lo _) (S.law.hi _)
      S.wp S.wk S.we (S.P.bound b).1 (S.P.bound b).2 rfl
  have h1 := (abs_lt.mp (err v hv)).1
  have h2 := (abs_lt.mp (err w hw)).2
  have h3 := S.cut b (W.O.rank v) (W.O.rank w) e hn
  have h4 : ((W.U.v w).score (κ*(S.δ*S.D)) (W.split g b) - W.U.level g)/(κ*(S.δ*S.D))
      < ((W.U.v v).score (κ*(S.δ*S.D)) (W.split g b) - W.U.level g)/(κ*(S.δ*S.D)) := by
    linarith only [h1,h2,h3,S.wp]
  have h := (div_lt_div_iff_of_pos_right S.o.kp).mp h4
  unfold ext
  rw [Curve.out_score, Curve.out_score]
  gcongr
  · exact mul_pos S.dpos S.dp
  · linarith only [h]

theorem split_own (g : W.O.Port) (b : S.P.B) (v : W.O.Item)
    (hv : g = W.O.home v) :
    -(S.lO/2) < (W.U.v v).score (κ*(S.δ*S.D)) (W.split g b) := by
  rw [hv]
  exact (W.U.close v).near S.o (W.U.ht _).1 (S.law.lo _) (S.law.hi _)
    (S.z_range b).1 (S.z_range b).2

theorem split_high (g : W.O.Port) (b : S.P.B) (v : W.O.Item)
    (hv : g = W.O.home v) : -2 ≤ (W.ext v).score κ (W.split g b) := by
  have hv' := W.split_own g b v hv
  unfold ext
  rw [Curve.out_score]
  have k := mul_pos S.dpos S.dp
  have low := lt_of_le_of_lt (by linarith [S.law.le_one] : (-1:ℝ) ≤ -(S.lO/2)) hv'
  linarith only [mul_lt_mul_of_pos_left low k,S.kcap]

theorem split_wins (g : W.O.Port) (b : S.P.B) (v w : W.O.Item)
    (hv : g = W.O.home v) (hw : g ≠ W.O.home w) :
    (W.ext w).score κ (W.split g b) < (W.ext v).score κ (W.split g b) := by
  have h := W.U.close w
  have hx := (W.slot_pos (W.split_slot g b)).1
  have hp := (W.U.ht (W.O.home w)).1
  have low : (W.U.v w).score (κ*(S.δ*S.D)) (W.split g b) < -(S.lO/2) := by
    rcases W.U.pp g (W.O.home w) hw with e|e
    · have eq := (W.split_slot g b).2
      have ht := (mul_le_mul_of_nonneg_left eq S.o.gp.le).trans e
      exact lt_trans (h.future S.o hp (S.law.lo _) (S.law.hi _) hx ht)
        (by linarith [S.law.le_one])
    · apply h.past S.o hp (S.law.lo _) (S.law.hi _) hx
      unfold split
      linarith only [e,mul_le_mul_of_nonneg_right (S.z_range b).1 (W.U.ht g).1.le,(W.U.ht g).1]
  unfold ext
  rw [Curve.out_score, Curve.out_score]
  apply sub_lt_sub_right
  exact mul_lt_mul_of_pos_left (low.trans (W.split_own _ _ _ hv)) (mul_pos S.dpos S.dp)

theorem local_cut_low (g h : W.O.Port) (b : S.P.B) (v : I.A.Item) :
    (W.localV h v).score κ (W.split g b) < -2 := by
  by_cases ne : g = h
  · subst h
    exact W.local_low _ _ (mul_le_mul_of_nonneg_right (S.z_range b).1 (W.U.ht g).1.le)
  exact W.local_outside (W.slot_pos (W.split_slot g b)).1
    (W.cross_slot (W.split_slot g b) h ne) _

def chart : Chart W.result L κ ε G where
  t p := W.port p.1 p.2
  x := W.test
  v := W.functions
  level p := W.level p.1 p.2
  ht := fun i => W.port_pos i.1 i.2
  hx := W.test_pos
  pp := fun p q e => W.port_gap p.1 q.1 p.2 q.2 e
  rp := fun y p => W.test_gap y p.1 p.2
  close := by
    rintro (v|⟨g,v⟩)
    · change Close (W.ext v) (W.port (W.O.home v) (W.O.rank v)) (L I.z) ε
      rw [I.top]
      exact (W.ext_info v).1
    · exact (W.ins_bound g v).1
  common := by
    rintro (v|⟨g,v⟩)
    · change (W.ext v).raw (W.port (W.O.home v) (W.O.rank v)) =
        W.level (W.O.home v) (W.O.rank v)
      have he : W.O.owner.symm (W.O.home v,W.O.rank v) = v := W.O.owner.symm_apply_apply _
      unfold level
      rw [he]
    · exact W.ins_level _ _
  member := by
    rintro (x|⟨g,x⟩|⟨g,b⟩) (v|⟨h,v⟩) e
    · exact W.out_high x v e
    · exact False.elim e
    · exact False.elim e
    · change g = h ∧ I.A.hit x v at e
      obtain ⟨rfl,k⟩ := e
      exact le_trans (by norm_num) (W.inner_high _ x v k).le
    · exact W.split_high g b v e.1
    · exact False.elim e
  strict := by
    rintro (x|⟨g,x⟩|⟨g,b⟩) (v|⟨h,v⟩) (w|⟨j,w⟩) e k
    · exact W.out_wins x v w e k
    · exact lt_of_lt_of_le (W.local_outside (W.U.hx x).1 (W.old_slot x j) w) (W.out_high x v e)
    · exact False.elim e
    · exact False.elim e
    · exact False.elim e
    · exact False.elim e
    · change g = h ∧ I.A.hit x v at e
      obtain ⟨rfl,hv⟩ := e
      exact (W.ext_low _ _ _).trans ((by norm_num : -((1:ℝ)/2) < -(1/10)).trans (W.inner_high _ x v hv))
    · change g = h ∧ I.A.hit x v at e
      obtain ⟨rfl,hv⟩ := e
      by_cases d : g = j
      · subst j
        exact W.inner_wins g x v w hv (fun e' => k ⟨rfl,e'⟩)
      · exact (W.local_outside (W.slot_pos (W.row_slot g x)).1
          (W.cross_slot (W.row_slot g x) j d) w).trans
          ((by norm_num : (-2:ℝ) < -(1/10)).trans (W.inner_high g x v hv))
    · by_cases hw : g = W.O.home w
      · exact W.split_same g b v w e.1 hw e.2 (fun hb => k ⟨hw,hb⟩)
      · exact W.split_wins g b v w e.1 hw
    · exact lt_of_lt_of_le (W.local_cut_low g j b w) (W.split_high g b v e.1)
    · exact False.elim e
    · exact False.elim e

end Merge

end
end EpsNets3D.TwoB
