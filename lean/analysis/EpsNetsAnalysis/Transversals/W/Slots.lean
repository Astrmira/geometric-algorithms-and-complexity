module

public import EpsNetsAnalysis.Transversals.W.Allocation

@[expose] public section

namespace EpsNets3D.Transversals.W
noncomputable section
open scoped Classical
open Finset

/-- 把长度为 5D/4 的参数区间分成四分之一单位的格子。
偏移取整后仍完整包含每个正份额的区间，端点的开闭不影响计数。 -/
def lit (D : ℕ) (e : Bool) (w a r : ℕ) :=
  if e then D/2+4*a+w ≤ r ∧ r < D/2+4*a+2*w
  else r+w < D/2+4*a ∧ D/2+4*a ≤ r+2*w

theorem lit_card {D a w : ℕ} (e : Bool) (ha : a < D) (h : 4*w ≤ D) :
    ((range (5*D)).filter (lit D e w a)).card = w := by
  cases e
  · have cut : (range (5*D)).filter (lit D false w a) =
        Ico (D/2+4*a-2*w) (D/2+4*a-w) := by
      ext r
      simp only [mem_filter,mem_range,mem_Ico,lit,Bool.false_eq_true,↓reduceIte]
      omega
    rw [cut,Nat.card_Ico];omega
  · have cut : (range (5*D)).filter (lit D true w a) =
        Ico (D/2+4*a+w) (D/2+4*a+2*w) := by
      ext r
      simp only [mem_filter,mem_range,mem_Ico,lit,↓reduceIte]
      omega
    rw [cut,Nat.card_Ico];omega

variable {D r k j a b : ℕ} {e f : Bool}

theorem lit_close (h : lit D e (width k) a r) (u : lit D f (width j) b r) (s : j ≤ k) :
    b < a + width k ∧ a < b + width k := by
  have := wm s
  cases e <;> cases f <;> simp [lit] at h u <;> omega

theorem lit_same (h : lit D e (width k) a r) (u : lit D f (width k) b r) (s : a ≠ b) :
    ahead e (width k) a b ∨ ahead f (width k) b a := by
  cases e <;> cases f <;> simp [lit,ahead] at h u ⊢ <;> omega

theorem lit_ahead (h : lit D e (width k) a r) (u : lit D f (width j) b r) (s : j < k) :
    ahead e (width k) a b := by
  have hw := wm (show j+1 ≤ k from s)
  rw [w1] at hw
  cases e <;> cases f <;> simp [lit,ahead] at h u ⊢ <;> omega

theorem lit_band (h : lit D e (width k) a r) (u : lit D f (width j) b r) (s : j+3 ≤ k) :
    band e (width k) a b := by
  have hw := wm s
  rw [w3] at hw
  cases e <;> cases f <;> simp [lit,band] at h u ⊢ <;> omega

variable {I : Type} [Fintype I] {g : Scene I} {l : Labels g} {z : Stops l}

def active (l : Labels g) (k : ℕ) (S : I) (p : Kind) :=
  lit g.D (sign p) (width k) (l.val S)

def price (k : ℕ) (a : ℝ) := a / (width k:ℝ)

theorem wp' (k : ℕ) : 0 < (width k:ℝ) := by exact_mod_cast wp k

theorem cost_cancel (k : ℕ) (a : ℝ) : price k a * (width k:ℝ) = a :=
  div_mul_cancel₀ _ (wp' k).ne'

theorem cheap (k : ℕ) {a : ℝ} (h : 0 ≤ a) : price k a ≤ a :=
  div_le_self h (by exact_mod_cast wp k)

theorem price_pos (k : ℕ) {a : ℝ} (h : 0 ≤ a) : 0 ≤ price k a :=
  div_nonneg h (wp' k).le

variable {m : Book I}

/-- 一个份额的未归一化边缘质量恰好等于其权重。 -/
theorem marginal (a : Plan z m) (k S p) :
    (∑ r ∈ range (5*g.D), gate (active l k S p r) (price k (m k S p))) = m k S p := by
  rcases (a.pos k S p).eq_or_lt with hz|hp
  · simp [hz.symm,price]
  rw [sum_gate]
  have c := lit_card (sign p) (l.lt S) ((a.budget k).wallet.scale _ _ hp)
  unfold active
  rw [c,mul_comm,cost_cancel]

end
end EpsNets3D.Transversals.W
