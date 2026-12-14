module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenStart

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

open FreeSites Nav
variable {I : Type} [Fintype I] {v : I → Space 4} {a b : I} {s : ℝ}
  {r f f' : ℕ → I} {m n i j : ℕ}

-- 圆周旋转或反向。从 d 出发，避免在证明里使用模运算的隐含边界条件。
def turn (m d : ℕ) (back : Bool) (i : ℕ) : ℕ :=
  if back then (if i ≤ d then d-i else m+d-i)
  else if d+i < m then d+i else d+i-m

def Cyc (i j k : ℕ) : Prop :=
  (i < j ∧ j < k) ∨ (j < k ∧ k < i) ∨ (k < i ∧ i < j)

variable {d k : ℕ} {back : Bool}

theorem turn_lt (b : Bool) (hd : d < m) (hi : i < m) : turn m d b i < m := by
  unfold turn
  split <;> split <;> omega

theorem turn_ne (b : Bool) (_hd : d < m) (ij : i < j) (hj : j < m) :
    turn m d b i ≠ turn m d b j := by
  cases b <;> simp only [turn,Bool.false_eq_true,↓reduceIte] <;>
    split <;> split <;> omega

theorem turn_cyc (_hd : d < m) (ij : i < j) (jk : j < k) (hk : k < m) :
    Cyc (turn m d false i) (turn m d false j) (turn m d false k) := by
  simp only [Cyc,turn,Bool.false_eq_true,↓reduceIte]
  split <;> split <;> split <;> omega

theorem turn_back (_hd : d < m) (ij : i < j) (jk : j < k) (hk : k < m) :
    Cyc (turn m d true i) (turn m d true k) (turn m d true j) := by
  simp only [Cyc,turn,↓reduceIte]
  split <;> split <;> split <;> omega

theorem Wheel.cyclic (w : Wheel v a b s r m) (hi : i < m) (hj : j < m) (hk : k < m)
    (u : Cyc i j k) : 0 < delta v a b s (r i) (r j) (r k) := by
  rcases u with ⟨p,q⟩|⟨p,q⟩|⟨p,q⟩
  · exact w.orient i j k p q hk
  · rw [delta_rot];exact w.orient j k i p q hi
  rw [← delta_rot];exact w.orient k i j p q hj

theorem Wheel.spin (w : Wheel v a b s r m) (hd : d < m) (rev : Bool) :
    ∃ t, Wheel v a b t (fun i => r (turn m d rev i)) m := by
  refine ⟨if rev then -s else s,w.ab,w.edge,w.size,w.lower,w.upper,w.maximal,?_,
    fun _ h => w.inside _ (turn_lt _ hd h),?_,?_⟩
  · split
    · exact neg_ne_zero.mpr w.nz
    exact w.nz
  · intro i j l u eq
    exact turn_ne rev hd l u (w.inj (turn_lt _ hd (l.trans u)) (turn_lt _ hd u) eq)
  intro i j k p q h
  cases rev with
  | false =>
    exact w.cyclic (turn_lt _ hd (p.trans (q.trans h)))
      (turn_lt _ hd (q.trans h)) (turn_lt _ hd h) (turn_cyc hd p q h)
  | true =>
    have t := w.cyclic (turn_lt _ hd (p.trans (q.trans h)))
      (turn_lt _ hd h) (turn_lt _ hd (q.trans h)) (turn_back hd p q h)
    rw [delta_rev] at t
    simpa [delta,neg_mul] using t

theorem Wheel.swap (w : Wheel v a b s r m) : Wheel v b a (-s) r m := by
  have h : rim v b a = rim v a b := by unfold rim;rw [pair_comm]
  refine ⟨w.ab.symm,by rw [pair_comm];exact w.edge,by rw [h];exact w.size,
    w.lower,w.upper,w.maximal,neg_ne_zero.mpr w.nz,?_,w.distinct,?_⟩
  · rw [h];exact w.inside
  intro i j k ij jk km
  unfold delta
  rw [br_swap0 v a b, neg_mul_neg]
  exact w.orient i j k ij jk km

end
end EpsNets3D.Transversals.Eleven
